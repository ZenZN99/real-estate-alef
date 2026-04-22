import { ReactNode } from "react";
import RootProviders from "@/app/root-providers";

type Props = {
  children: ReactNode;
  direction: "rtl" | "ltr";
};

export default function Document({ children, direction }: Props) {
  return <RootProviders direction={direction}>{children}</RootProviders>;
}
