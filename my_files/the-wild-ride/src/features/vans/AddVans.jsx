import Button from "../../ui/Button";
import CreateVanForm from "./CreateVanForm";
import Modal from "../../ui/Modal";

function AddVan() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="van-form">
          <Button $variation="secondary">Add new van</Button>
        </Modal.Open>

        <Modal.Window name="van-form">
          <CreateVanForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
export default AddVan;
