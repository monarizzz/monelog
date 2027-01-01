import { ReactNode } from "react";
import Header from "@/commons/layout/components/Header/Header";
import GithubBtn from "@/commons/layout/components/GithubBtn/GithubBtn";

type Props = {
  children?: ReactNode;
};

const LayoutMain = ({ children }: Props) => {
  return (
    <>
      <Header />
      {children}
      {/* TODO:いつかヘッダーへ移動させる */}
      <div className="fixed right-4 bottom-4">
        <GithubBtn />
      </div>
    </>
  );
};

export default LayoutMain;
