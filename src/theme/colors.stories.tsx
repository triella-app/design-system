import { styled } from "storybook/internal/theming";
import { colorTheme } from "./colors";
import type { Meta, StoryObj } from "@storybook/react-vite";

const ColorBox = styled.div<{$color: string}>`
  width: 100px;
  height: 100px;
  border-radius: 6px;
  border: 1px solid ${colorTheme.namedColors.gray500};
  background: ${({ $color }) => $color};
`;

const ColorBoxFullWidth = styled(ColorBox)`
  width: 100%;
`

const ColorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
`;

const Colors = () => (
  <>
    <section>
      <div>
        <h3>Principal gradient</h3>
          <ColorBoxFullWidth
            $color={colorTheme.gradients.primary}
          />
      </div>
      <div>
        <h3>Principal colors</h3>
        <ColorGrid>
          <ColorBox $color={colorTheme.namedColors.coral} />
          <ColorBox $color={colorTheme.namedColors.violet} />
          <ColorBox $color={colorTheme.namedColors.cyan} />
        </ColorGrid>
      </div>
    </section>
    <section>
      <div>
        <h3>Light Theme Colors</h3>
        <ColorGrid>
          {Object.entries(colorTheme.light).map(([colorName, colorValue]) => (
            <ColorBox 
              key={colorName} 
              title={colorName} 
              $color={ colorValue }
            />
          ))}
        </ColorGrid>
      </div>
    </section>
    <section>
      <div>
        <h3>Dark Theme Colors</h3>
        <ColorGrid>
          {Object.entries(colorTheme.dark).map(([colorName, colorValue]) => (
            <ColorBox 
              key={colorName} 
              title={colorName} 
              $color={ colorValue }
            />
          ))}
        </ColorGrid>
      </div>
    </section>
  </>
);

const meta: Meta<typeof Colors> = {
  title: "Assets/Colors",
  component: Colors,
  parameters: {
    docs: {
      description: {
        component:
          "Colors palette"
      }
    }
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Colors>;

export const Default: Story = {};
