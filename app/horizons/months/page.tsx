import { HorizonAxisPage } from "../../_components/HorizonAxisPage";
import { monthColumns } from "../../_data/horizonPages";

export default function MonthsPage() {
  return <HorizonAxisPage columns={monthColumns} panelLabel="Year" />;
}
