import { HorizonAxisPage } from "../_components/HorizonAxisPage";
import { horizonColumns } from "../_data/horizonPages";

export default function HorizonsPage() {
  return <HorizonAxisPage columns={horizonColumns} panelLabel="Horizons" />;
}
