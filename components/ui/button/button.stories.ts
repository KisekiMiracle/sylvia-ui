import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Test Button",
    variant: undefined,
    mode: undefined,
    leadingIcon: undefined,
    trailingIcon: undefined,
    outline: false,
  },
  argTypes: {
    variant: {
      options: ["default", "primary", "secondary"],
      control: { type: "radio" },
    },
    mode: {
      options: ["default", "neumorphic"],
      control: { type: "radio" },
    },
    outline: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Button", variant: "default", mode: "default" },
};

export const Primary: Story = {
  args: {
    label: "Button",
    variant: "primary",
    mode: "default",
  },
};

export const Secondary: Story = {
  args: { label: "Button", variant: "secondary", mode: "default" },
};
