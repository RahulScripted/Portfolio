
const FULL_NAME = /^\p{L}[\p{L}\p{M}'’.-]*(?:\s+\p{L}[\p{L}\p{M}'’.-]*)+$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

export function nameError(value: string): string {
  const name = value.trim();
  if (!name) return "Please enter your name.";
  if (!/\s/.test(name)) return "Please enter your first and last name.";
  if (!FULL_NAME.test(name)) return "Names can only use letters, spaces, hyphens and apostrophes.";
  return "";
}

export function emailError(value: string): string {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (!EMAIL.test(email)) return "Please enter a valid email address.";
  return "";
}

if (process.env.NODE_ENV !== "production") {
  const ok = (got: string, want: string, input: string) => console.assert(got === want, `validate: ${JSON.stringify(input)} gave ${JSON.stringify(got)}`);
  for (const good of ["Rahul Goswami", "  Rahul   Goswami ", "Anne-Marie O'Neil", "José García", "राहुल गोस्वामी"]) ok(nameError(good), "", good);
  ok(nameError(""), "Please enter your name.", "");
  ok(nameError("Rahul"), "Please enter your first and last name.", "Rahul");
  ok(nameError("Rahul 123"), "Names can only use letters, spaces, hyphens and apostrophes.", "Rahul 123");
  for (const good of ["goswami.rahul1002@gmail.com", "a+b@mail.co.in"]) ok(emailError(good), "", good);
  for (const bad of ["rahul@", "rahul@gmail", "rahul@gmail.c", "rahul@gmail..com", "ra hul@gmail.com", "rahul@@gmail.com", "rahul@gmail.c0m"])
    ok(emailError(bad), "Please enter a valid email address.", bad);
}
