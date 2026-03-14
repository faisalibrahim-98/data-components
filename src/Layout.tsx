import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { Layout as AntLayout, Menu } from 'antd';
import { useLocation } from 'react-router-dom';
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
  const location = useLocation();

  const navItems: ItemType<MenuItemType>[] = [
    {
      key: '/grid',
      label: <NavLink to="/grid">Grid</NavLink>
    },
    {
      key: '/timeline',
      label: <NavLink to="/timeline">Timeline</NavLink>
    }
  ];

  return (
    <AntLayout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={[`${location.pathname}`]}
          items={navItems}
          className="layout-menu"
        />
      </Header>
      <Content className="layout-content">{children}</Content>
    </AntLayout>
  );
};
export default Layout;
