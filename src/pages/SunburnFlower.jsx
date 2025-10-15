import {useEffect, React} from "react";
import HeroSection from "../core/components/HeroSection";
import DataTable from "../core/components/DataTable";
const tableData = [
  {
    strain: "Banana Punch (H)",
    terpenes: "2.75",
    thc: "23.3",
    information: "Limonene, ocimene, caryophyllene",
  },
  {
    strain: "ButterWolf",
    terpenes: "2.62",
    thc: "24.2",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    strain: "Cadillac Rainbow",
    terpenes: "2.42",
    thc: "26.8",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Chem de la Chem",
    terpenes: "3.67",
    thc: "27",
    information: "Caryophyllene, myrcene, limonene",
  },
  {
    strain: "Lucky Charms",
    terpenes: "2.56",
    thc: "23.1",
    information: "Limonene, linalool, caryophyllene",
  },
  {
    strain: "Now n Later (H)",
    terpenes: "2.04",
    thc: "19.5",
    information: "Myrcene, caryophyllene, pinene",
  },
  {
    strain: "Petrol Station",
    terpenes: "3.13",
    thc: "26.7",
    information: "Caryophyllene, limonene, ocimene",
  },
  {
    strain: "White Burgundy",
    terpenes: "2.08",
    thc: "20.5",
    information: "Caryophyllene, humulene, limonene",
  },
];
const SunburnFlower = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Sunburn Flower"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"Sunburn Flower"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default SunburnFlower;
