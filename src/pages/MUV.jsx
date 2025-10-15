import {useEffect, React} from "react";
import HeroSection from "../core/components/HeroSection";
import DataTable from "../core/components/DataTable";
const tableData = [
  {
    strain: "Grape Bubblegum (H)",
    thc: "23.0",
    terpenes: "",
    information: "",
  },
  {
    strain: "Cherry on Top (I)",
    thc: "21.4",
    terpenes: "",
    information: "",
  },
  {
    strain: "Fruit Pops (I)",
    thc: "21.36",
    terpenes: "",
    information: "",
  },
  {
    strain: "Triangle Kush (I)",
    thc: "22.8",
    terpenes: "",
    information: "",
  },
  {
    strain: "Cherry Punch (H)",
    thc: "22.6",
    terpenes: "",
    information: "",
  },
  {
    strain: "B-52 Bomber (S)",
    thc: "18.2",
    terpenes: "",
    information: "",
  },
  {
    strain: "Glitter Bomb (I)",
    thc: "20.9",
    terpenes: "",
    information: "",
  },
  {
    strain: "Tropical Teeth #2 (I)",
    thc: "21.9",
    terpenes: "",
    information: "",
  },
  {
    strain: "Gelanoidz #9 (I)",
    thc: "28.2",
    terpenes: "",
    information: "",
  },
  {
    strain: "Pai Gow Punch (H)",
    thc: "20.3",
    terpenes: "",
    information: "",
  },
  {
    strain: "Cold Cookies",
    thc: "18.7",
    terpenes: "",
    information: "",
  },
  {
    strain: "Tropical Teeth #8",
    thc: "22.9",
    terpenes: "",
    information: "",
  },
  {
    strain: "Wino #4",
    thc: "21.9",
    terpenes: "",
    information: "",
  },
  {
    strain: "Gelanoidz",
    thc: "20",
    terpenes: "",
    information: "",
  },
  {
    strain: "Gelanoidz #4",
    thc: "19.18",
    terpenes: "",
    information: "",
  },
];
const MUV = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"MUV"}
        desc={
          " Lorem ipsum dolor sit amet consectetur. Varius amet nisl magna scelerisque egestas.Varius amet nisl magna scelerisque egestas."
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"MUV"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default MUV;
