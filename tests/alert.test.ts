import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it, vi } from 'vitest';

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

  it('全局 componentsDefault 的 close 处理器会执行', async () => {
    const close = vi.fn();
    const wrapper = mount(UiloConfigProvider, {
      props: {
        config: { componentsDefault: { UAlert: { events: { close } } } },
      },
      slots: { default: () => h(UAlert, { closable: true }) },
    });
    await wrapper.find('.u-alert__close').trigger('click');
    expect(close).toHaveBeenCalledTimes(1);
    expect(wrapper.findComponent(UAlert).emitted('close')).toHaveLength(1);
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

  it('支持图标、操作区与关闭文本', () => {
    const wrapper = mount(UAlert, {
      props: { closable: true, showIcon: true, closeText: '知道了' },
      slots: { action: () => h('button', '撤销') },
    });
    expect(wrapper.find('.u-alert__icon').text()).toBe('i');
    expect(wrapper.find('.u-alert__action').text()).toBe('撤销');
    expect(wrapper.find('.u-alert__close').text()).toBe('知道了');
    expect(wrapper.find('.u-alert__close').classes()).toContain('u-alert__close--text');
  });

  it('图标插槽优先于内置图标', () => {
    const wrapper = mount(UAlert, {
      props: { showIcon: true },
      slots: { icon: () => '!' },
    });
    expect(wrapper.find('.u-alert__icon').text()).toBe('!');
  });

  it('支持描述与自定义关闭图标', () => {
    const wrapper = mount(UAlert, {
      props: { title: '标题', description: '描述', closable: true },
      slots: { 'close-icon': () => '✕' },
    });
    expect(wrapper.find('.u-alert__description').text()).toBe('描述');
    expect(wrapper.find('.u-alert__close').text()).toBe('✕');
  });

  it('支持 filled、banner、center 与 status 角色', () => {
    const wrapper = mount(UAlert, {
      props: { filled: true, banner: true, center: true, role: 'status' },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['u-alert--filled', 'u-alert--banner', 'u-alert--center']),
    );
    expect(wrapper.attributes('role')).toBe('status');
  });
});
