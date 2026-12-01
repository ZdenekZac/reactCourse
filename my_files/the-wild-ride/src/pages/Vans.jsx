import Heading from "../ui/Heading";
import Row from "../ui/Row";
import VanTableOperations from "../features/vans/VanTableOperations";
import VanTable from "../features/vans/VanTable";
import AddVans from "../features/vans/AddVans";

function Vans() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Vans</Heading>
        <VanTableOperations></VanTableOperations>
      </Row>

      <Row type="vertical">
        <VanTable />
        <AddVans />
      </Row>
    </>
  );
}

export default Vans;
