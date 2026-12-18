import GithubSlugger from "github-slugger";
import Image, { type ImageProps } from "next/image";
import {
  type DetailedHTMLProps,
  type HTMLAttributes,
  type ReactNode,
  Children,
  isValidElement,
} from "react";

import type { LinkProps } from "next/dist/client/app-dir/link";
import { MinolithLink } from "@/components/MinolithLink";
import {
  Blockquote,
  type BlockquoteProps,
  Card,
  CardBody,
  type CardBodyProps,
  CardFooter,
  type CardFooterProps,
  CardHeader,
  type CardHeaderProps,
  type CardProps,
  Dialogue,
  DialogueAvatar,
  DialogueAvatarContainer,
  type DialogueAvatarContainerProps,
  type DialogueAvatarProps,
  DialogueContentContainer,
  type DialogueContentContainerProps,
  DialogueMessage,
  DialogueMessageInner,
  type DialogueMessageInnerProps,
  type DialogueMessageProps,
  DialogueName,
  type DialogueNameProps,
  type DialogueProps,
  Div,
  type DivProps,
  Figure,
  FigureCaption,
  type FigureCaptionProps,
  FigureContent,
  type FigureContentProps,
  type FigureProps,
  Heading,
  Message,
  MessageBody,
  type MessageBodyProps,
  MessageHeader,
  type MessageHeaderProps,
  type MessageProps,
  Paragraph,
  type ParagraphProps,
  Section,
  type SectionProps,
  Span,
  type SpanProps,
} from "react-minolith/components";
import {
  Centering,
  type CenteringProps,
  Column,
  type ColumnProps,
  Columns,
  type ColumnsProps,
} from "react-minolith/layouts";
import type ColorName from "react-minolith/types/ColorName";

function extractTextFromChildren(children: ReactNode): string {
  let text = "";

  Children.forEach(children, (child) => {
    if (child === null || child === undefined) {
      return;
    }

    if (typeof child === "string" || typeof child === "number") {
      text += String(child);
      return;
    }

    if (isValidElement(child)) {
      const elementProps = child.props as { children?: ReactNode };
      // props.children が存在すれば再帰的に処理
      if (elementProps.children) {
        text += extractTextFromChildren(elementProps.children);
      }
      return;
    }
  });

  return text;
}

export default function useMDXComponents<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
>() {
  const slugger = new GithubSlugger();

  const getHeadingId = (children?: ReactNode) => {
    const text =
      typeof children === "string"
        ? children
        : extractTextFromChildren(children);
    return slugger.slug(text);
  };

  const components = {
    a: (props: LinkProps) => {
      return (
        <MinolithLink
          role="link"
          target="_blank"
          rel="noopener noreferrer nofollow"
          {...props}
        />
      );
    },
    blockquote: (props: BlockquoteProps<BaseComponentColorNameType>) => {
      return <Blockquote<BaseComponentColorNameType> {...props} />;
    },
    Card: (props: CardProps<BaseComponentColorNameType>) => {
      return <Card<BaseComponentColorNameType> {...props} />;
    },
    CardHeader: (props: CardHeaderProps<BaseComponentColorNameType>) => {
      return <CardHeader<BaseComponentColorNameType> {...props} />;
    },
    CardBody: (props: CardBodyProps<BaseComponentColorNameType>) => {
      return <CardBody<BaseComponentColorNameType> {...props} />;
    },
    CardFooter: (props: CardFooterProps<BaseComponentColorNameType>) => {
      return <CardFooter<BaseComponentColorNameType> {...props} />;
    },
    Centering: (props: CenteringProps<BaseComponentColorNameType>) => (
      <Centering<BaseComponentColorNameType> {...props} />
    ),
    Columns: (props: ColumnsProps<BaseComponentColorNameType>) => (
      <Columns<BaseComponentColorNameType> {...props} />
    ),
    Column: (props: ColumnProps<BaseComponentColorNameType>) => (
      <Column<BaseComponentColorNameType> {...props}>
        <Div spacing={{ padding: 0.5 }}>{props.children}</Div>
      </Column>
    ),
    Dialogue: (props: DialogueProps<BaseComponentColorNameType>) => (
      <Div spacing={{ padding: { top: 1, bottom: 1 } }}>
        <Dialogue<BaseComponentColorNameType> {...props} />
      </Div>
    ),
    DialogueAvatarContainer: (
      props: DialogueAvatarContainerProps<BaseComponentColorNameType>,
    ) => <DialogueAvatarContainer<BaseComponentColorNameType> {...props} />,
    DialogueAvatar: (
      props: DialogueAvatarProps<BaseComponentColorNameType>,
    ) => <DialogueAvatar<BaseComponentColorNameType> as={Image} {...props} />,
    DialogueContentContainer: (
      props: DialogueContentContainerProps<BaseComponentColorNameType>,
    ) => <DialogueContentContainer<BaseComponentColorNameType> {...props} />,
    DialogueName: (props: DialogueNameProps<BaseComponentColorNameType>) => (
      <DialogueName<BaseComponentColorNameType>
        {...props}
        style={{
          fontFamily: props.className?.includes("dialog-name-minominolyly")
            ? "var(--font-family--kaisei-decol)"
            : undefined,
        }}
      />
    ),
    DialogueMessage: (
      props: DialogueMessageProps<BaseComponentColorNameType>,
    ) => <DialogueMessage<BaseComponentColorNameType> {...props} />,
    DialogueMessageInner: (
      props: DialogueMessageInnerProps<BaseComponentColorNameType>,
    ) => <DialogueMessageInner<BaseComponentColorNameType> {...props} />,
    div: (props: DivProps<BaseComponentColorNameType>) => <Div {...props} />,
    Div: (props: DivProps<BaseComponentColorNameType>) => <Div {...props} />,
    Figure: (props: FigureProps<BaseComponentColorNameType>) => (
      <Figure<BaseComponentColorNameType> {...props} />
    ),
    FigureContent: (props: FigureContentProps<BaseComponentColorNameType>) => (
      <FigureContent<BaseComponentColorNameType> {...props} />
    ),
    FigureCaption: (props: FigureCaptionProps<BaseComponentColorNameType>) => (
      <FigureCaption<BaseComponentColorNameType> {...props} />
    ),
    h1: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={1}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    h2: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={2}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    h3: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={3}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    h4: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={4}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    h5: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={5}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    h6: (
      props: DetailedHTMLProps<
        HTMLAttributes<HTMLHeadingElement>,
        HTMLHeadingElement
      >,
    ) => {
      return (
        <Heading
          level={6}
          id={getHeadingId(props.children)}
          spacing={{ padding: { y: 1 } }}
          {...props}
        />
      );
    },
    img: (props: ImageProps) => {
      // eslint-disable-next-line jsx-a11y/alt-text
      return <Image {...props} />;
    },
    Message: (props: MessageProps<BaseComponentColorNameType>) => (
      <Message<BaseComponentColorNameType> {...props} />
    ),
    MessageHeader: (props: MessageHeaderProps<BaseComponentColorNameType>) => (
      <MessageHeader<BaseComponentColorNameType> {...props} />
    ),
    MessageBody: (props: MessageBodyProps<BaseComponentColorNameType>) => (
      <MessageBody<BaseComponentColorNameType> {...props} />
    ),
    p: (props: ParagraphProps<BaseComponentColorNameType>) => {
      return <Paragraph<BaseComponentColorNameType> {...props} />;
    },
    Paragraph: (props: ParagraphProps<BaseComponentColorNameType>) => {
      return <Paragraph<BaseComponentColorNameType> {...props} />;
    },
    section: (props: SectionProps<BaseComponentColorNameType>) => (
      <Section<BaseComponentColorNameType> {...props} />
    ),
    Section: (props: SectionProps<BaseComponentColorNameType>) => (
      <Section<BaseComponentColorNameType> {...props} />
    ),
    span: (props: SpanProps<BaseComponentColorNameType>) => (
      <Span<BaseComponentColorNameType> {...props} />
    ),
    Span: (props: SpanProps<BaseComponentColorNameType>) => (
      <Span<BaseComponentColorNameType> {...props} />
    ),
  };

  return components;
}
