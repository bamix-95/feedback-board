import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createBoardSchema,
  type CreateBoardInput,
} from "../../schemas/board.schema";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Plus } from "lucide-react";
import { useCreateBoard } from "../../hooks/useBoard";

interface CreateBoardFormProps {
  onSuccess: () => void;
}

const CreateBoardForm = ({ onSuccess }: CreateBoardFormProps) => {
  const { createBoard, isLoading } = useCreateBoard();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateBoardInput>({
    resolver: zodResolver(createBoardSchema),
  });

  const onSubmit = async (values: CreateBoardInput) => {
    await createBoard(values, () => {
      reset();
      onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="name"
        label="Board Name"
        placeholder="e.g. My App Feedback"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        id="description"
        label="Description"
        placeholder="What is this board for?"
        error={errors.description?.message}
        {...register("description")}
      />
      <Button
        label="Create Board"
        icon={Plus}
        isLoading={isLoading}
        fullWidth
      />
    </form>
  );
};

export default CreateBoardForm;
