import { Link, Stage, Step } from '../../component/content';
import type { Copy } from '../locale.service';
import type { siteConfig } from '../site.config';

export function createHomeContent(config: typeof siteConfig, t: Copy) {
  const inquire: Link = { path: '/contact', label: t.inquire };
  const stage: Stage = {
    ...t.stage,
    image: config.tape,
    primary: inquire,
    secondary: { label: t.how, path: '/home', fragment: 'ablauf' },
  };
  const steps: readonly Step[] = [
    { icon: 'package', ...t.steps.send },
    { icon: 'cassette-tape', ...t.steps.convert },
    { icon: 'cloud-download', ...t.steps.receive },
  ];
  return { stage, steps, inquire };
}
