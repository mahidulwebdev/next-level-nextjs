import { PropsWithChildren } from "react";

function Wrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section className=" w-7xl mx-auto">{children}</section>;
}

export default Wrapper;
