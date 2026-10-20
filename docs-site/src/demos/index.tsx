import ButtonDemo from './button';
import BadgeDemo from './badge';
import CardDemo from './card';
import MoneyFieldDemo from './money-field';
import TableDemo from './table';
import IconGalleryDemo from './icon-gallery';
import BannerDemo from './banner';
import ModalDemo from './modal';
import CalloutCardDemo from './callout-card';
import AccordionDemo from './accordion';
import ProgressBarDemo from './progress-bar';
import PaginationDemo from './pagination';
import ClickableChipDemo from './clickable-chip';
import MetricCardDemo from './metric-card';
import TooltipDemo from './tooltip';
import SpinnerDemo from './spinner';
import ThumbnailDemo from './thumbnail';
import AccountConnectionDemo from './account-connection';
import ActionListDemo from './action-list';
import PageHeaderDemo from './page-header';
import TextFieldDemo from './text-field';
import SelectDemo from './select';
import CheckboxDemo from './checkbox';
import RadioDemo from './radio';
import SwitchDemo from './switch';
import DropAreaDemo from './drop-area';
import ColorPickerDemo from './color-picker';
import DatePickerDemo from './date-picker';
import ButtonGroupDemo from './button-group';
import SplitButtonDemo from './split-button';
import ContextualSaveBarDemo from './contextual-save-bar';
import BulkActionsDemo from './bulk-actions';
import AutocompleteDemo from './autocomplete';
import FiltersDemo from './filters';
import DividerDemo from './divider';
import LinkDemo from './link';
import ListDemo from './list';
import MenuDemo from './menu';
import MomoFieldDemo from './momo-field';

const DEMOS: Record<string, () => JSX.Element> = {
  button: ButtonDemo,
  badge: BadgeDemo,
  card: CardDemo,
  'money-field': MoneyFieldDemo,
  table: TableDemo,
  icon: IconGalleryDemo,
  banner: BannerDemo,
  modal: ModalDemo,
  'callout-card': CalloutCardDemo,
  accordion: AccordionDemo,
  'progress-bar': ProgressBarDemo,
  pagination: PaginationDemo,
  'clickable-chip': ClickableChipDemo,
  'metric-card': MetricCardDemo,
  tooltip: TooltipDemo,
  spinner: SpinnerDemo,
  thumbnail: ThumbnailDemo,
  'account-connection': AccountConnectionDemo,
  'action-list': ActionListDemo,
  'page-header': PageHeaderDemo,
  'text-field': TextFieldDemo,
  select: SelectDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  switch: SwitchDemo,
  'drop-area': DropAreaDemo,
  'color-picker': ColorPickerDemo,
  'date-picker': DatePickerDemo,
  'button-group': ButtonGroupDemo,
  'split-button': SplitButtonDemo,
  'contextual-save-bar': ContextualSaveBarDemo,
  'bulk-actions': BulkActionsDemo,
  autocomplete: AutocompleteDemo,
  filters: FiltersDemo,
  divider: DividerDemo,
  link: LinkDemo,
  list: ListDemo,
  menu: MenuDemo,
  'momo-field': MomoFieldDemo,
};

export default function Demo({ slug }: { slug: string }) {
  const Component = DEMOS[slug];
  if (!Component) return <p>Démo en cours de finalisation pour « {slug} ».</p>;
  return <Component />;
}
