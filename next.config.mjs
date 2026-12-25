export default { output: "standalone" };
if (process.env.NODE_ENV === "production" && !process.env.E2E_BUILD_TOKEN) {
  throw new Error("Missing required build secret");
}
