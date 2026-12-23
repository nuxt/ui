import { toRaw } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import Accordion from '../../src/runtime/components/Accordion.vue'
import AlertDialog from '../../src/runtime/components/AlertDialog.vue'
import Calendar from '../../src/runtime/components/Calendar.vue'
import Carousel from '../../src/runtime/components/Carousel.vue'
import ChatReasoning from '../../src/runtime/components/ChatReasoning.vue'
import ChatTool from '../../src/runtime/components/ChatTool.vue'
import Checkbox from '../../src/runtime/components/Checkbox.vue'
import CheckboxGroup from '../../src/runtime/components/CheckboxGroup.vue'
import Collapsible from '../../src/runtime/components/Collapsible.vue'
import ColorPicker from '../../src/runtime/components/ColorPicker.vue'
import DateInput from '../../src/runtime/components/DateInput.vue'
import DatePicker from '../../src/runtime/components/DatePicker.vue'
import Dialog from '../../src/runtime/components/Dialog.vue'
import Drawer from '../../src/runtime/components/Drawer.vue'
import FileInput from '../../src/runtime/components/FileInput.vue'
import HoverCard from '../../src/runtime/components/HoverCard.vue'
import Input from '../../src/runtime/components/Input.vue'
import NavigationAccordion from '../../src/runtime/components/NavigationAccordion.vue'
import NavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import NumberInput from '../../src/runtime/components/NumberInput.vue'
import OtpInput from '../../src/runtime/components/OtpInput.vue'
import PasswordInput from '../../src/runtime/components/PasswordInput.vue'
import Popover from '../../src/runtime/components/Popover.vue'
import RadioGroup from '../../src/runtime/components/RadioGroup.vue'
import Rating from '../../src/runtime/components/Rating.vue'
import Resizable from '../../src/runtime/components/Resizable.vue'
import Slider from '../../src/runtime/components/Slider.vue'
import Switch from '../../src/runtime/components/Switch.vue'
import Textarea from '../../src/runtime/components/Textarea.vue'
import TimeInput from '../../src/runtime/components/TimeInput.vue'
import Timeline from '../../src/runtime/components/Timeline.vue'
import Toggle from '../../src/runtime/components/Toggle.vue'
import ToggleGroup from '../../src/runtime/components/ToggleGroup.vue'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import {
  createAccordionController,
  createAlertDialogController,
  createCalendarController,
  createCarouselController,
  createCheckboxController,
  createCheckboxGroupController,
  createCollapsibleController,
  createColorPickerController,
  createDateInputController,
  createDatePickerController,
  createDialogController,
  createDrawerController,
  createFileInputController,
  createHoverCardController,
  createInputController,
  createNavigationMenuController,
  createNumberInputController,
  createOTPInputController,
  createPasswordInputController,
  createPopoverController,
  createRadioGroupController,
  createRatingController,
  createResizableController,
  createSliderController,
  createSwitchController,
  createTimeInputController,
  createTimelineController,
  createToggleController,
  createToggleGroupController,
  createTooltipController
} from '../../src/runtime/composables/controllers'

// Set by UI SDK on a controller while a component drives it
const attached = Symbol.for('ui-sdk.controller.attached')

// A `controller` is read through a computed everywhere: one passed after the mount, or swapped, takes over
describe('controller passed after the mount', () => {
  const items = [{ label: 'A', value: 'a', content: 'A' }, { label: 'B', value: 'b', content: 'B' }]

  it.each([
    ['Accordion', Accordion, { items }, createAccordionController],
    ['AlertDialog', AlertDialog, { open: true, title: 'T' }, createAlertDialogController],
    ['Calendar', Calendar, {}, createCalendarController],
    ['Carousel', Carousel, { items: ['a', 'b'] }, createCarouselController],
    ['ChatReasoning', ChatReasoning, { text: 'Thinking' }, createCollapsibleController],
    ['ChatTool', ChatTool, { text: 'Tool' }, createCollapsibleController],
    ['Checkbox', Checkbox, {}, createCheckboxController],
    ['CheckboxGroup', CheckboxGroup, { items: ['a', 'b'] }, createCheckboxGroupController],
    ['Collapsible', Collapsible, {}, createCollapsibleController],
    ['ColorPicker', ColorPicker, {}, createColorPickerController],
    ['DateInput', DateInput, {}, createDateInputController],
    ['DatePicker', DatePicker, {}, createDatePickerController],
    ['Dialog', Dialog, { open: true, title: 'T' }, createDialogController],
    ['Drawer', Drawer, { open: true, title: 'T' }, createDrawerController],
    ['FileInput', FileInput, {}, createFileInputController],
    ['HoverCard', HoverCard, {}, createHoverCardController],
    ['Input', Input, {}, createInputController],
    ['NavigationAccordion', NavigationAccordion, { items: [{ label: 'A', value: 'a', children: [{ label: 'A1', to: '/a1' }] }] }, createAccordionController],
    ['NavigationMenu', NavigationMenu, { items: [{ label: 'A', value: 'a', children: [{ label: 'A1', to: '/a1' }] }] }, createNavigationMenuController],
    ['NumberInput', NumberInput, {}, createNumberInputController],
    ['OtpInput', OtpInput, {}, createOTPInputController],
    ['PasswordInput', PasswordInput, {}, createPasswordInputController],
    ['Popover', Popover, {}, createPopoverController],
    ['RadioGroup', RadioGroup, { items: ['a', 'b'] }, createRadioGroupController],
    ['Rating', Rating, {}, createRatingController],
    ['Resizable', Resizable, { items: [{}, {}] }, createResizableController],
    ['Slider', Slider, {}, createSliderController],
    ['Switch', Switch, {}, createSwitchController],
    ['Textarea', Textarea, {}, createInputController],
    ['TimeInput', TimeInput, {}, createTimeInputController],
    ['Timeline', Timeline, { items: [{ title: 'A', value: 'a' }] }, createTimelineController],
    ['Toggle', Toggle, { label: 'A' }, createToggleController],
    ['ToggleGroup', ToggleGroup, { items: [{ label: 'A', value: 'a' }] }, createToggleGroupController],
    ['Tooltip', Tooltip, { text: 'T' }, createTooltipController]
  ] as const)('%s', async (_, component: any, props, create: () => any) => {
    const wrapper = await mountSuspended(component, { props, attachTo: document.body })
    const own = (wrapper.vm as any).controller

    const controller = create() as Record<symbol, unknown>
    await wrapper.setProps({ controller })
    await flushPromises()

    // `setProps` hands the props through `reactive()`
    expect(toRaw((wrapper.vm as any).controller)).toBe(controller)
    expect(controller[attached]).toBe(true)
    expect(own[attached]).toBeFalsy()

    wrapper.unmount()
  })
})
