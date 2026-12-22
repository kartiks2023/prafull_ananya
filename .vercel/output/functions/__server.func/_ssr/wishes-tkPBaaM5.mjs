import { a as string, i as object, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/wishes-tkPBaaM5.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var SIDES = [
	"Bride's Side",
	"Groom's Side",
	"Both Sides"
];
var wishSchema = object({
	guestName: string().trim().min(1, "Please enter your full name.").max(80, "Please keep the name within 80 characters."),
	message: string().trim().min(1, "Please write your wish.").max(500, "Please keep the wish within 500 characters."),
	guestSide: _enum(SIDES, { error: "Please choose which side you are from." })
});
function isSide(value) {
	return SIDES.includes(value);
}
function toWish(row) {
	if (!isSide(row.guest_side)) return null;
	return {
		id: Number(row.id),
		guestName: row.guest_name,
		message: row.message,
		guestSide: row.guest_side
	};
}
async function database() {
	const { getSql } = await import("./db-D9y2DTX3.mjs");
	return getSql();
}
var listWishes_createServerFn_handler = createServerRpc({
	id: "4088b3440523a234fb8d78f3fb357a6d4001effa2f34ac96f44bb6b6e5d27e1b",
	name: "listWishes",
	filename: "src/lib/wishes.ts"
}, (opts) => listWishes.__executeServer(opts));
var listWishes = createServerFn({ method: "POST" }).handler(listWishes_createServerFn_handler, async () => {
	return (await (await database())`
    select id, guest_name, message, guest_side
    from wedding_wishes
    order by created_at desc, id desc
    limit 200
  `).flatMap((row) => {
		const wish = toWish(row);
		return wish ? [wish] : [];
	});
});
var submitWish_createServerFn_handler = createServerRpc({
	id: "205f5edeb168f63c7ffc445dabd26d61671da77e38fe98133e5adbd87408eee3",
	name: "submitWish",
	filename: "src/lib/wishes.ts"
}, (opts) => submitWish.__executeServer(opts));
var submitWish = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = wishSchema.safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
	return parsed.data;
}).handler(submitWish_createServerFn_handler, async ({ data }) => {
	const sql = await database();
	if ((await sql`
      select id
      from wedding_wishes
      where guest_name = ${data.guestName}
        and message = ${data.message}
        and created_at > now() - interval '2 minutes'
      limit 1
    `).length > 0) throw new Error("This wish was just saved. Please wait a moment before sending it again.");
	if ((await sql`
      select id
      from wedding_wishes
      where guest_name = ${data.guestName}
        and created_at > now() - interval '1 hour'
    `).length >= 8) throw new Error("Please wait a little while before sending more wishes.");
	const rows = await sql`
      insert into wedding_wishes (guest_name, message, guest_side)
      values (${data.guestName}, ${data.message}, ${data.guestSide})
      returning id, guest_name, message, guest_side
    `;
	const saved = rows[0] ? toWish(rows[0]) : null;
	if (!saved) throw new Error("Your wish could not be saved. Please try again.");
	return saved;
});
export { listWishes_createServerFn_handler, submitWish_createServerFn_handler };
