import { useState } from "react";
import "./addMovie.css";
import { Button, Form, Modal } from "react-bootstrap";

const AddMovie = ({ movieAdd }) => {
  /* =============== react bootsrap ================ */
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  //================================================//
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState("");
  const [posterUrl, setPosterUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    movieAdd({
      id: Math.random(),
      title: title,
      description: description,
      rate: rate,
      posterUrl: posterUrl,
    });    
    setTitle("");
    setDescription("");
    setRate("");
    setPosterUrl("");
    handleClose();
  };
  return (
    <div>
      <Button className="btn-add" variant="primary" onClick={handleShow}>
        Add Movie
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Modal title</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter movie title, for example: Titanic..."
                onChange={(e) => setTitle(e.target.value)}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="brief description of the movie..."
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
              <Form.Label>Rate</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter the rate : 1-5"
                value={rate}
                step={1}
                min={1}
                max={5}
                maxLength={1}
                onChange={(e) => setRate(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
              <Form.Label>Poster URL</Form.Label>
              <Form.Control
                type="URL"
                placeholder="https://example.gif"
                onChange={(e) => setPosterUrl(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="success" type="submit" disabled={!title.trim() || !description.trim() || !posterUrl.trim() || !rate.trim()}>
              Save changes
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AddMovie;
