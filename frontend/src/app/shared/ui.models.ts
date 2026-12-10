export interface SelectOption<TValue extends string = string> {
  label: string;
  value: TValue;
}

export interface UiAction {
  label: string;
  priority?: 'primary' | 'secondary';
  disabled?: boolean;
}

export type ToolbarFilter = | {
  id: string;
  type: 'search';
  placeholder: string;
  value: string;
} | {
  id: string;
  type: 'select';
  label: string;
  value: string;
  options: SelectOption[];
};

export interface ToolbarToggle {
  options: SelectOption[];
  selectedValue: string;
}
