import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createCommentSchema,
  type CreateCommentInput,
} from "../../schemas/comment.schema";
import { useCreateComment } from "../../hooks/useComment";
import Button from "../ui/Button";
import { Send } from "lucide-react";

interface CreateCommentFormProps {
  postId: string;
}

const CreateCommentForm = ({ postId }: CreateCommentFormProps) => {
  const { createComment, isLoading } = useCreateComment();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCommentInput>({
    resolver: zodResolver(createCommentSchema),
  });

  const onSubmit = async (values: CreateCommentInput) => {
    await createComment(postId, values, () => reset());
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2"
      noValidate
    >
      <textarea
        {...register("content")}
        placeholder="Write a comment..."
        rows={3}
        className={`w-full px-3 py-2 text-sm rounded-lg border bg-surface text-foreground placeholder:text-muted-foreground 
            outline-none transition-colors resize-none focus:border-primary
          ${errors.content ? "border-error" : "border-border"}`}
      />
      {errors.content && (
        <p className="text-xs text-error">{errors.content.message}</p>
      )}
      <div className="flex justify-end">
        <Button label="Comment" icon={Send} isLoading={isLoading} />
      </div>
    </form>
  );
};

export default CreateCommentForm;
