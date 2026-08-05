import { HorizonAxisPage } from "../../_components/HorizonAxisPage";
import { dayColumns } from "../../_data/horizonPages";

export default function DaysPage() {
  return <HorizonAxisPage columns={dayColumns} panelLabel="Week" />;
}
