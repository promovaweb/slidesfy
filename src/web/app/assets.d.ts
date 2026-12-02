/** Image files imported by the web app: Bun's bundler turns them into URLs. */
declare module "*.png" {
  const url: string;
  export default url;
}
