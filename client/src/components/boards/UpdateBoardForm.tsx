import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  updateBoardSchema,
  type UpdateBoardInput,
} from "../../schemas/board.schema";
import { useUpdateBoard } from "../../hooks/useBoard";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Save } from "lucide-react";
import type { Board } from "../../@types";

interface UpdateBoardFormProps {
  board: Board;
  onSuccess: () => void;
}

const UpdateBoardForm = ({ board, onSuccess }: UpdateBoardFormProps) => {
  const { update, isLoading } = useUpdateBoard();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateBoardInput>({
    resolver: zodResolver(updateBoardSchema),
    defaultValues: {
      name: board.name,
      description: board.description,
    },
  });

  const onSubmit = async (values: UpdateBoardInput) => {
    await update(board.id, values, onSuccess);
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
        label="Save Changes"
        icon={Save}
        isLoading={isLoading}
        fullWidth
      />
    </form>
  );
};

export default UpdateBoardForm;
