import type { ReactNode } from "react";
import GlobalHeader from "../components/GlobalHeader";
import GlobalFooter from "../components/GlobalFooter";

interface Props {
  children: ReactNode;
}

const GlobalLayout = ({ children }: Props) => {
  return (
    <div className="global-layout">
      <GlobalHeader />
      <div className="global-content">
        {children}
      </div>
      <GlobalFooter />
    </div>
  );
};

export default GlobalLayout;