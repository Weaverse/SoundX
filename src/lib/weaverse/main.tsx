import type { ReactNode, Ref } from "react";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type MainProps = WeaverseElementProps & {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
};

export default function Main({ children, className, ref, ...rest }: MainProps) {
  return (
    <div {...elementAttributes(rest)} className={className} ref={ref}>
      {children}
    </div>
  );
}

export { schema } from "./main-schema";
