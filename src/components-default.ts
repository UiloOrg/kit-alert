import type {
  Props as UAlertProps,
  Emits as UAlertEmits,
  Slots as UAlertSlots,
} from './UAlert.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAlert?: UiloComponentDefault<UAlertProps, UAlertEmits, UAlertSlots>;
  }
}
