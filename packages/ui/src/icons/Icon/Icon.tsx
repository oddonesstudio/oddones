import type { ComponentType } from "react";
import type { IconProps } from "./IconBase";

export type IconComponents = Record<string, ComponentType<IconProps>>;

type NamedIconProps<T extends IconComponents> = IconProps & {
  name: keyof T & string;
  icons: T;
};

export function Icon<T extends IconComponents>({ name, icons, ...props }: NamedIconProps<T>) {
  const IconComponent: ComponentType<IconProps> = icons[name];

  if (!IconComponent) return null;

  return <IconComponent {...props} />;
}
