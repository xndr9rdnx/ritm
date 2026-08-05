import { HorizonAxisPage } from "../../_components/HorizonAxisPage";
import { weekColumns } from "../../_data/horizonPages";

export default function WeeksPage() {
  return <HorizonAxisPage columns={weekColumns} panelLabel="Month" />;
}
