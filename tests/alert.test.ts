import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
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

  it('关闭按钮使用内置本地化名称', () => {
    const zh = mount(UAlert, { props: { closable: true } });
    expect(zh.find('.u-alert__close').attributes('aria-label')).toBe('关闭');

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(UAlert, { closable: true }) },
    });
    expect(en.find('.u-alert__close').attributes('aria-label')).toBe('Close');
  });
});
