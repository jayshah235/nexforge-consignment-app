import { useForm } from "react-hook-form";
import Button from "../../components/button";
import Input from "../../components/form/input";
import CustomSelect from "../../components/form/select";
import { units } from "../../constants/dropdownData";
import { useNavigate } from "react-router-dom";
import { HttpPostHook } from "../../services/httpPostHook";
import { HttpGetHook } from "../../services/httpGetHook";
import { api } from "../../config/api";
import styles from "./styles.module.scss";

interface labelValue {
  label: string;
  value: string;
}

interface formData {
  source: labelValue;
  destination: labelValue;
  weight: number;
  units: labelValue;
  width: number | null;
  height: number | null;
  depth: number | null;
}

const CreateConsignment = () => {
  const navigate = useNavigate();
  const { data: locationsData } = HttpGetHook<{
    locations: string[];
  }>(api.locations, true);
  const { loading: submitLoading, httpPost } = HttpPostHook("POST", true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<formData>({
    defaultValues: {
      units: units?.[0],
    },
  });

  const watchSource = watch("source");
  const watchDestination = watch("destination");

  const onSubmit = (data: formData) => {
    const payload = {
      source: data?.source?.value,
      destination: data?.destination?.value,
      weight: Number(data?.weight),
      dimensions: {
        width: Number(data?.width),
        height: Number(data?.height),
        depth: Number(data?.depth),
        unit: data?.units?.value || "cm",
      },
    };
    httpPost(api.consignment, payload, true).then((res) => {
      if (res) {
        reset({
          units: units?.[0],
        });
        navigate("/listing");
      }
    });
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.column2}>
        <CustomSelect
          label="Source"
          placeholder="Select source"
          requiredField
          options={locationsData?.locations?.map((item) => {
            return {
              label: item,
              value: item,
              isDisabled: item === watchDestination?.value,
            };
          })}
          {...register("source", { required: true })}
          onChange={(e) => setValue("source", e)}
          showError={errors?.source?.type === "required"}
          errorMessage="Please select source"
          isClearable
        />
        <CustomSelect
          label="Destination"
          requiredField
          placeholder="Select destination"
          options={locationsData?.locations?.map((item) => {
            return {
              label: item,
              value: item,
              isDisabled: item === watchSource?.value,
            };
          })}
          {...register("destination", { required: true })}
          onChange={(e) => setValue("destination", e)}
          showError={errors?.destination?.type === "required"}
          errorMessage="Please select destination"
          isClearable
        />
        <Input
          label="Weight"
          requiredField
          step="any"
          placeholder="Enter weight"
          type="number"
          {...register("weight", {
            required: "Please enter weight",
            min: {
              value: 1,
              message: "Weight must be at least 1",
            },
            max: {
              value: 1000,
              message: "Weight cannot exceed 1000",
            },
          })}
          showError={!!errors?.weight}
          errorMessage={errors?.weight?.message}
        />
        <CustomSelect
          label="Units"
          value={watch("units")}
          requiredField
          placeholder="Select units"
          options={units}
          {...register("units")}
          onChange={(e) => {
            setValue("units", e);
            setValue("width", null);
            setValue("height", null);
            setValue("depth", null);
          }}
        />
      </div>
      <h4 className={styles.label}>Dimensions</h4>
      <div className={styles.column3}>
        <Input
          label="Width"
          requiredField
          placeholder="Enter width"
          type="number"
          {...register("width", {
            required: "Please enter weight",
            min: {
              value: 1,
              message: "Width must be at least 1",
            },
            max: {
              value: 12,
              message: "Width cannot exceed 12",
            },
          })}
          showError={!!errors?.width}
          errorMessage={errors?.width?.message}
        />
        <Input
          label="Height"
          requiredField
          placeholder="Enter height"
          type="number"
          {...register("height", {
            required: "Please enter height",
            min: {
              value: 1,
              message: "Height must be at least 1",
            },
            max: {
              value: 12,
              message: "Height cannot exceed 12",
            },
          })}
          showError={!!errors?.height}
          errorMessage={errors?.height?.message}
        />
        <Input
          label="Depth"
          requiredField
          placeholder="Enter depth"
          type="number"
          {...register("depth", {
            required: "Please enter depth",
            min: {
              value: 1,
              message: "Depth must be at least 1",
            },
            max: {
              value: 12,
              message: "Depth cannot exceed 12",
            },
          })}
          showError={!!errors?.depth}
          errorMessage={errors?.depth?.message}
        />
      </div>
      <div className={styles.btnContainer}>
        <Button
          label={submitLoading ? "Submitting..." : "Submit"}
          disabled={submitLoading}
        />
      </div>
    </form>
  );
};

export default CreateConsignment;
