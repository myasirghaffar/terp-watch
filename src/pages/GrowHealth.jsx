import {useEffect, React} from "react";
import HeroSection from "../core/components/HeroSection";
import DataTable from "../core/components/DataTable";
const tableData = [
  {
    strain: "",
    thc: "",
    information: "myrcene, carophyllene, pinene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "limonene, carophyllene, pinene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "carophyllene, limonene, humulene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
    terpenes: "",
  },
  {
    strain: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
    terpenes: "",
  },
];
const GrowHealth = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Growth Healthy Flower List"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"Grow Health"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default GrowHealth;
