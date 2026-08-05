import { HorizonAxisPage } from "../../_components/HorizonAxisPage";
import { yearColumns } from "../../_data/horizonPages";

export default function YearsPage() {
  return <HorizonAxisPage columns={yearColumns} panelLabel="Life" />;
}
