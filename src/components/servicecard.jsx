function ServiceCard(props) {//create a component that can receive data
  return (
    <div className="service-card">
      <h2>{props.title}</h2>   
      <p>{props.description}</p>
    </div>
  );
}

export default ServiceCard;  //allow other files to import this component