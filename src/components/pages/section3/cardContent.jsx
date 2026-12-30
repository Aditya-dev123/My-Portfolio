function CardContent(props) {
  return (
    <div className="w-[30%] h-[60%] shrink-0">
      <div
        style={{ borderColor: props.colour }}
        className="border h-full w-full p-6 flex flex-wrap justify-between content-evenly gap-2 rounded-[30px]"
      >
        <span>{props.upperLogo}</span>
        <h1 className="text-5xl font-bold mt-5 w-full">{props.head}</h1>
        <p className="text-2xl my-5 w-full">{props.content}</p>
        <div className="w-full flex flex-wrap">
          {props.tags?.map((tag, index) => (
            <span
              key={index}
              style={{
                color: props.colour,
                borderColor: props.colour,
              }}
              className="h-fit w-fit border px-3.5 py-0.5 rounded-2xl font-semibold my-2 mr-2"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CardContent;
