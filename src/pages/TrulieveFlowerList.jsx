import {useEffect, React} from "react";
import DataTable from "../core/components/DataTable";
import HeroSection from "../core/components/HeroSection";
const tableData = [
  {
    strain: "PPP (I)",
    terpenes: "2.33",
    thc: "25.4",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Yellow Fin (I)",
    terpenes: "2.24",
    thc: "28.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Rattler (S)",
    terpenes: "2.55",
    thc: "29.3",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Blue Fin (H)",
    terpenes: "3.08",
    thc: "25.6",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Khalifa Mints",
    terpenes: "2.92",
    thc: "26.8",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Khalifa Kush",
    terpenes: "3.04",
    thc: "27.8",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Flamingo Kush",
    terpenes: "2.58",
    thc: "26.0",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Guava 2.0 (I)",
    terpenes: "2.92",
    thc: "25.3",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Gushers (I)",
    terpenes: "1.92",
    thc: "24.2",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Biscotti (I)",
    terpenes: "2.27",
    thc: "24.4",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Singapore Sling (H)",
    terpenes: "2.07",
    thc: "31.0",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    strain: "Earthquake (S)",
    terpenes: "2.75",
    thc: "28.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Diesel Dough (I)",
    terpenes: "3.13",
    thc: "27.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Sour Grapez",
    terpenes: "2.31",
    thc: "30.0",
    information: "Caryophyllene, myrcene, limonene",
  },
  {
    strain: "Nitro Dream (H)",
    terpenes: "2.91",
    thc: "27.5",
    information: "Myrcene, limonene, linalool",
  },
  {
    strain: "Jungle Cake (I)",
    terpenes: "2.95",
    thc: "27.7",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Fruit Gushrs (I)",
    terpenes: "2.22",
    thc: "27.5",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    strain: "Gass Mask (I)",
    terpenes: "3.80",
    thc: "30.3",
    information: "Limonene, caryophyllene, linalool",
  },
  {
    strain: "First Frost (S)",
    terpenes: "2.50",
    thc: "30.9",
    information: "Caryophyllene, myrcene, limonene",
  },
  {
    strain: "Juicy Jane (H)",
    terpenes: "3.13",
    thc: "27.4",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    strain: "Shipwreck (S)",
    terpenes: "2.44",
    thc: "29.0",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    strain: "Solomon Grundy (H)",
    terpenes: "2.41",
    thc: "28.8",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    strain: "Sour OG Chem (H)",
    terpenes: "2.71",
    thc: "32.3",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    strain: "Space Age Cake (I)",
    terpenes: "4.91",
    thc: "26.5",
    information: "Caryophyllene, limonene, linalool",
  },

  {
    strain: "First Coast Kush (I)",
    terpenes: "3.49",
    thc: "26.7",
    information: "myrcene, limonene, carophyllene",
  },
  {
    strain: "Angel Cake (H)",
    terpenes: "3.57",
    thc: "22.0",
    information: "carophyllene, limonene, linalool",
  },
  {
    strain: "Space Coast Cake (I)",
    terpenes: "2.49",
    thc: "29.9",
    information: "carophyllene, limonene, linalool",
  },
];

const TrulieveFlowerList = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Trulieve Flower List"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"Trulieve Flower List"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default TrulieveFlowerList;
