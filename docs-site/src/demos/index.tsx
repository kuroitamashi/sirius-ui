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
};

export default function Demo({ slug }: { slug: string }) {
  const Component = DEMOS[slug];
  if (!Component) return <p>Démo en cours de finalisation pour « {slug} ».</p>;
  return <Component />;
}
