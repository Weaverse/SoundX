import type { ReactNode } from "react";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type MainProps = WeaverseElementProps & {
  children?: ReactNode;
};

export default function Main({ children, className, ...rest }: MainProps) {
  return (
    <div {...elementAttributes(rest)} className={className}>
      {children}
    </div>
  );
}

export { schema } from "./main-schema";
