import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "./fonts";


const Fonts = () => (
  <div>
    <Text.H1>Heading 1</Text.H1>
    <Text.H2>Heading 2</Text.H2>
    <Text.H3>Heading 3</Text.H3>
    <Text.H4>Heading 4</Text.H4>
    <Text.H5>Heading 5</Text.H5>
    <Text.H6>Heading 6</Text.H6>
    <Text.P>This is a paragraph demonstrating the body text style.</Text.P>
    <ul>
      <li>This is a list item demonstrating the list item style.</li>
      <li>This is another list item demonstrating the list item style.</li>
    </ul>
    <ol>
      <li>This is an ordered list item demonstrating the list item style.</li>
      <li>This is another ordered list item demonstrating the list item style.</li>
    </ol>
    <Text>abcdefghijklmnopqrstuvwxyz</Text>
    <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
    <p>àáâäçèéêëìíîïòóôöùúûü</p>
  </div>
);

const meta: Meta<typeof Fonts> = {
  title: "Assets/Fonts",
  component: Fonts,
  parameters: {
    docs: {
      description: {
        component:
          "Font styles"
      }
    }
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Fonts>;

export const Default: Story = {
  render: Fonts,
};

export const Paragraphs: Story = {
  render: () => (
    <>
      <Text.H1>Heading 1</Text.H1>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading1</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>

      <Text.H2>Heading 2</Text.H2>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading2</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>

      <Text.H3>Heading 3</Text.H3>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading3</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>

      <Text.H4>Heading 4</Text.H4>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading4</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>

      <Text.H5>Heading 5</Text.H5>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading5</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>

      <Text.H6>Heading 6</Text.H6>
      <Text.P>This is a paragraph demonstrating the body text style after a <Text.B>Heading6</Text.B> element. Sed ut <Text.Em>perspiciatis</Text.Em> unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</Text.P>
    </>
  ),
};
