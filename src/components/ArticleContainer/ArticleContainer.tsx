import { PropsWithChildren } from "react";
import { Div } from "react-minolith/components";
import { Centering } from "react-minolith/layouts";

export default function ArticleContainer(props: PropsWithChildren) {
  return (
    <Centering as={"article"}>
      <Div
        css={{
          maxWidth: "48rem",
          width: "100%",
          margin: "0 auto",
          lineHeight: 1.9,
        }}
        spacing={{ padding: { y: 1.5 } }}
      >
        {props.children}
      </Div>
    </Centering>
  );
}
