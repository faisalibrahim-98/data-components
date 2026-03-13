import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { Layout as AntLayout, Menu } from 'antd';
import { NavLink } from 'react-router-dom';
import '@/Layout.css';

const { Header, Content } = AntLayout;

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * The main loayout of the application.
 *
 * @param {React.ReactNode} children - Child components which will be rendered inside this layout
 */
const Layout = ({ children }: LayoutProps) => {
  const navItems: ItemType<MenuItemType>[] = [
    {
      key: 'grid-link',
      label: <NavLink to="/grid">Grid</NavLink>
    },
    {
      key: 'timeline-link',
      label: <NavLink to="/timeline">Timeline</NavLink>
    },
    {
      key: 'form-link',
      label: <NavLink to="/form">Form</NavLink>
    }
  ];

  return (
    <AntLayout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['grid-link']}
          items={navItems}
          className="layout-menu"
        />
      </Header>
      <Content className="layout-content">{children}</Content>
    </AntLayout>
  );
};
export default Layout;
