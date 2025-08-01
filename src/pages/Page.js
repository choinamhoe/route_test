import { useParams } from "react-router-dom";
function Page() {
  const { id } = useParams();
  console.log(id);

  return <p> 기재된 값 : {id}</p>;
}
export default Page;
