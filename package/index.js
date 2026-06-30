export const name = "@nkoech-test/fusion-setup-fixture";
export const version = "1.0.0";

export function hello(who = "world") {
  return `Hello, ${who}! from ${name}@${version}`;
}

export default hello;
