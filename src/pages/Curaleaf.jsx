import {useEffect, React} from "react";
import HeroSection from "../core/components/HeroSection";
import DataTable from "../core/components/DataTable";
const tableData = [
  {
    strain: "Orange Z",
    terpenes: " ",
    thc: "26.2",
    information: "myrcene, limonene, linalool",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, pinene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
  {
    strain: "  ",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },

  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, limonene, humulene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
  {
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
];
const Curaleaf = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Curaleaf Flower List"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"Curaleaf Flower List"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default Curaleaf;
