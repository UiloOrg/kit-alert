import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UAlert from '../src/UAlert.vue';

describe('UAlert', () => {
  it('渲染变体、标题与默认插槽', () => {
    const wrapper = mount(UAlert, {
      props: { variant: 'danger', title: '失败' },
      slots: { default: '内容' },
    });
    expect(wrapper.classes()).toContain('u-alert--danger');
    expect(wrapper.text()).toContain('失败');
    expect(wrapper.text()).toContain('内容');
    expect(wrapper.attributes('role')).toBe('alert');
  });

  it('可关闭时触发 close', async () => {
    const wrapper = mount(UAlert, { props: { closable: true } });
    await wrapper.find('.u-alert__close').trigger('click');
    expect(wrapper.emitted('close')).toHaveLength(1);
  });
});
