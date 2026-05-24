import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createPostSchema,
  type CreatePostInput,
} from "../../schemas/post.schema";
import { useCreatePost } from "../../hooks/usePost";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Send } from "lucide-react";

interface CreatePostFormProps {
  boardId: string;
  onSuccess: () => void;
}

const CreatePostForm = ({ boardId, onSuccess }: CreatePostFormProps) => {
  const { createPost, isLoading } = useCreatePost();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePostInput>({
    resolver: zodResolver(createPostSchema),
    defaultValues: { type: "feature" },
  });

  const onSubmit = async (values: CreatePostInput) => {
    await createPost(boardId, values, () => {
      reset();
      onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="title"
        label="Title"
        placeholder="Short and descriptive title"
        error={errors.title?.message}
        {...register("title")}
      />
      <Input
        id="description"
        label="Description"
        placeholder="Describe the bug or feature in detail"
        error={errors.description?.message}
        {...register("description")}
      />
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground">Type</label>
        <select
          {...register("type")}
          className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-surface text-foreground outline-none 
          focus:border-primary transition-colors"
        >
          <option value="feature">Feature Request</option>
          <option value="bug">Bug Report</option>
        </select>
      </div>
      <Button label="Submit Post" icon={Send} isLoading={isLoading} fullWidth />
    </form>
  );
};

export default CreatePostForm;
