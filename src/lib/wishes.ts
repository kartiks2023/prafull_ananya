import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const SIDES = ["Bride's Side", "Groom's Side", "Both Sides"] as const;

export type GuestSide = (typeof SIDES)[number];

export const wishSchema = z.object({
  guestName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(80, "Please keep the name within 80 characters."),
  message: z
    .string()
    .trim()
    .min(1, "Please write your wish.")
    .max(500, "Please keep the wish within 500 characters."),
  guestSide: z.enum(SIDES, { error: "Please choose which side you are from." }),
});

export type WishInput = z.infer<typeof wishSchema>;

export type Wish = {
  id: number;
  guestName: string;
  message: string;
  guestSide: GuestSide;
};

type WishRow = {
  id: number;
  guest_name: string;
  message: string;
  guest_side: string;
};

function isSide(value: string): value is GuestSide {
  return (SIDES as readonly string[]).includes(value);
}

function toWish(row: WishRow): Wish | null {
  if (!isSide(row.guest_side)) return null;
  return {
    id: Number(row.id),
    guestName: row.guest_name,
    message: row.message,
    guestSide: row.guest_side,
  };
}

async function database() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

export const listWishes = createServerFn({ method: "POST" }).handler(async () => {
  const sql = await database();
  const rows = await sql<WishRow>`
    select id, guest_name, message, guest_side
    from wedding_wishes
    order by created_at desc, id desc
    limit 200
  `;
  return rows.flatMap((row) => {
    const wish = toWish(row);
    return wish ? [wish] : [];
  });
});

export const submitWish = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = wishSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
    }
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const sql = await database();

    const recentSame = await sql<{ id: number }>`
      select id
      from wedding_wishes
      where guest_name = ${data.guestName}
        and message = ${data.message}
        and created_at > now() - interval '2 minutes'
      limit 1
    `;
    if (recentSame.length > 0) {
      throw new Error("This wish was just saved. Please wait a moment before sending it again.");
    }

    const recentByName = await sql<{ id: number }>`
      select id
      from wedding_wishes
      where guest_name = ${data.guestName}
        and created_at > now() - interval '1 hour'
    `;
    if (recentByName.length >= 8) {
      throw new Error("Please wait a little while before sending more wishes.");
    }

    const rows = await sql<WishRow>`
      insert into wedding_wishes (guest_name, message, guest_side)
      values (${data.guestName}, ${data.message}, ${data.guestSide})
      returning id, guest_name, message, guest_side
    `;
    const saved = rows[0] ? toWish(rows[0]) : null;
    if (!saved) {
      throw new Error("Your wish could not be saved. Please try again.");
    }
    return saved;
  });
