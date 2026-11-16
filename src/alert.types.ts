/** 提示类型。
 * @en Alert variant. */
export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

/** 提示条属性。
 * @en Alert props. */
export interface Props {
  /**
   * 语义类型。
   * @default 'info'
   * @en Visual variant.
   */
  variant?: AlertVariant;
  /** 标题。
   * @en Title. */
  title?: string;
  /**
   * 是否可关闭。
   * @default false
   * @en Whether the alert can be dismissed.
   */
  closable?: boolean;
  /** 关闭按钮的无障碍名称。
   * @default 内置“关闭”（随 locale）
   * @en Accessible name for the close button; defaults to the current locale label. */
  closeLabel?: string;
}

/** 提示条事件。
 * @en Alert events. */
export interface Emits {
  /** 点击关闭按钮。
   * @en Emitted when the close button is clicked. */
  close: [];
}

/** 提示条插槽。
 * @en Alert slots. */
export interface Slots {
  /** 正文内容。
   * @en Body content. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
}
