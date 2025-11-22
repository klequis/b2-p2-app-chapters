import { Buttons } from '~/ui-components/buttons'
import { Colors } from '~/ui-components/colors'
import { Menu } from '~/ui-components/menu';

export default function UI() {
  return (
    <div>
      <h1>UI Components</h1>
      <div>
        <h2>Menu</h2>
        <Menu />
      </div>
      <Colors />
      <Buttons />
    </div>
  );
}