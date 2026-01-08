import EditTopicForm from "../../../components/EditTopicForm"; // <--- YE FIX KIYA HAI

const getTopicById = async (id) => {
  try {
    const res = await fetch(`http://localhost:3000/api/notes/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch topic");
    }

    return res.json();
  } catch (error) {
    console.log(error);
  }
};

export default async function EditTopic({ params }) {
  const { id } = await params;
  const { note } = await getTopicById(id);
  const { title, description } = note;

  return <EditTopicForm id={id} title={title} description={description} />;
}