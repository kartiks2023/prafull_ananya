-- Public wedding wishes. Guests may add a wish; they cannot change or remove one.
-- created_at is stored only so the newest wish can be shown first. Never display it.
create table if not exists wedding_wishes (
  id serial primary key,
  guest_name text not null,
  message text not null,
  guest_side text not null,
  created_at timestamptz not null default now(),
  constraint wedding_wishes_name_ok check (
    char_length(btrim(guest_name)) >= 1
    and char_length(guest_name) <= 80
    and guest_name = btrim(guest_name)
  ),
  constraint wedding_wishes_message_ok check (
    char_length(btrim(message)) >= 1
    and char_length(message) <= 500
    and message = btrim(message)
  ),
  constraint wedding_wishes_side_ok check (
    guest_side in ('Bride''s Side', 'Groom''s Side', 'Both Sides')
  )
);

create index if not exists wedding_wishes_created_idx
  on wedding_wishes (created_at desc, id desc);
