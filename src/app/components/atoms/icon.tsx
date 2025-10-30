import { CSSProperties } from "react";
import DashboardSVG from "@/app/assets/icons/dashboard-icon.svg";
import ReportSVG from "@/app/assets/icons/report-icon.svg";
import UserSVG from "@/app/assets/icons/user-icon.svg";
import ArrowSVG from "@/app/assets/icons/arrow-icon.svg";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export const Dashboard = (props: IconProps) => {
  return <DashboardSVG {...props} />;
};

export const Report = (props: IconProps) => {
  return <ReportSVG {...props} />;
};

export const User = (props: IconProps) => {
  return <UserSVG {...props} />;
};

export const Arrow = (props: IconProps) => {
  return <ArrowSVG {...props} />;
};
