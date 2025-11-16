import { Card } from "react-bootstrap";
import Rating from "./Rating";

const MovieCard = ({ movie }) => {
  return (
    <div>
      <Card style={{ width: "18rem", height: "100%", padding: "3%" }}>
        {/* image du film */}
        <Card.Img variant="top" src={movie.posterUrl} />
        {/* attributs du film : nom, nationalité, âge.. */}
        <Card.Body style={{ maxHeight: "20rem", overflowY: "auto" }}>
          {/* titre du film */}
          <Card.Title style={{ marginBottom: "20px" }}>{movie.title}</Card.Title>
          {/* composant Rating pour afficher les étoiles de notation */}
          <Rating rate={movie.rate} isRating={true} />
          {/* description du film */}
          <Card.Text as="div" style={{ marginTop: "20px" }}>{movie.description}</Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default MovieCard;
