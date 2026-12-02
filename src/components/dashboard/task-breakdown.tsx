"use client";

import { useState } from "react";
import {
  saveAcceptedTaskStepsAction,
} from "@/app/actions/ai";
import { toggleTaskSubtaskAction } from "@/app/actions/tasks";
import { MAX_TASK_SUBTASKS, type Task } from "@/types/task";

interface TaskBreakdownProps {
  task: Pick<Task, "id" | "subtasks">;
}

function getGeneratedSteps(value: unknown): string[] | null {
  if (
    typeof value !== "object" ||
    value === null ||
    !("steps" in value) ||
    !Array.isArray(value.steps) ||
    value.steps.length < 1 ||
    value.steps.length > MAX_TASK_SUBTASKS
  ) {
    return null;
  }

  const steps: string[] = [];
  for (const item of value.steps) {
    if (typeof item !== "string") {
      return null;
    }

    const step = item.trim();
    if (
      !step ||
      step.length > 200 ||
      steps.some((existing) => existing.toLowerCase() === step.toLowerCase())
    ) {
      return null;
    }

    steps.push(step);
  }

  return steps;
}

function getApiError(value: unknown) {
  if (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }

  return null;
}

export function TaskBreakdown({ task }: TaskBreakdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [areSavedStepsVisible, setAreSavedStepsVisible] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [suggestedSteps, setSuggestedSteps] = useState<string[]>([]);
  const [selectedSteps, setSelectedSteps] = useState<string[]>([]);
  const [seenSuggestions, setSeenSuggestions] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [subtaskError, setSubtaskError] = useState("");
  const [pendingSubtaskId, setPendingSubtaskId] = useState<string | null>(null);

  async function generateSteps() {
    setErrorMessage("");
    setIsOpen(true);
    setIsGenerating(true);

    try {
      const response = await fetch(
        `/api/tasks/${encodeURIComponent(task.id)}/breakdown`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            excludedSteps: Array.from(
              new Set([
                ...seenSuggestions,
                ...suggestedSteps,
              ]),
            ).slice(-100),
          }),
          cache: "no-store",
        },
      );
      const payload: unknown = await response.json();

      if (!response.ok) {
        setErrorMessage(
          getApiError(payload) ?? "Could not generate task steps. Try again.",
        );
        return;
      }

      const steps = getGeneratedSteps(payload);
      if (!steps) {
        setErrorMessage("The AI returned invalid steps. Try generating them again.");
        return;
      }

      setSuggestedSteps(steps);
      setSelectedSteps(steps);
      setSeenSuggestions((current) =>
        Array.from(new Set([...current, ...steps])).slice(-100),
      );
    } catch (error) {
      console.error("Task breakdown generation failed", error);
      setErrorMessage("Could not generate task steps. Try again.");
    } finally {
      setIsGenerating(false);
    }
  }

  async function saveSteps() {
    setErrorMessage("");
    setIsSaving(true);

    try {
      const result = await saveAcceptedTaskStepsAction(task.id, selectedSteps);
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }

      setSuggestedSteps([]);
      setSelectedSteps([]);
      setIsOpen(false);
    } catch (error) {
      console.error("Saving task breakdown failed", error);
      setErrorMessage("Could not save the selected steps. Try again.");
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleSubtask(subtaskId: string, isCompleted: boolean) {
    setPendingSubtaskId(subtaskId);
    setSubtaskError("");

    try {
      await toggleTaskSubtaskAction(subtaskId, isCompleted);
    } catch (error) {
      console.error("Updating task subtask failed", error);
      setSubtaskError("Could not update this step. Try again.");
    } finally {
      setPendingSubtaskId(null);
    }
  }

  return (
    <div className="space-y-3">
      {task.subtasks.length > 0 && (
        <div className="rounded-lg bg-slate-50 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <h3
              id={`saved-steps-heading-${task.id}`}
              className="text-xs font-semibold text-slate-700"
            >
              Saved steps
            </h3>
            <button
              type="button"
              aria-expanded={areSavedStepsVisible}
              aria-controls={`saved-steps-${task.id}`}
              onClick={() => setAreSavedStepsVisible((visible) => !visible)}
              className="text-xs font-semibold text-violet-700 hover:text-violet-900"
            >
              {areSavedStepsVisible
                ? "Hide saved steps"
                : `Show saved steps (${task.subtasks.length})`}
            </button>
          </div>
          {areSavedStepsVisible && (
            <ul
              id={`saved-steps-${task.id}`}
              aria-labelledby={`saved-steps-heading-${task.id}`}
              className="mt-2 space-y-2"
            >
              {task.subtasks.map((subtask) => (
                <li key={subtask.id}>
                  <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={subtask.isCompleted}
                      disabled={pendingSubtaskId !== null}
                      aria-label={`Mark ${subtask.title} ${
                        subtask.isCompleted ? "incomplete" : "complete"
                      }`}
                      onChange={(event) =>
                        void toggleSubtask(subtask.id, event.target.checked)
                      }
                      className="mt-0.5 accent-violet-600"
                    />
                    <span
                      className={
                        subtask.isCompleted ? "text-slate-400 line-through" : ""
                      }
                    >
                      {subtask.title}
                    </span>
                    {pendingSubtaskId === subtask.id && (
                      <span role="status" className="text-slate-400">
                        Saving...
                      </span>
                    )}
                  </label>
                </li>
              ))}
            </ul>
          )}
          {subtaskError && (
            <p role="alert" className="mt-2 text-xs text-rose-700">
              {subtaskError}
            </p>
          )}
        </div>
      )}

      {!isOpen &&
      task.subtasks.length >= MAX_TASK_SUBTASKS &&
      suggestedSteps.length === 0 ? (
        <p role="status" className="text-xs text-slate-500">
          Maximum of {MAX_TASK_SUBTASKS} saved steps reached.
        </p>
      ) : !isOpen ? (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => {
            if (suggestedSteps.length > 0) {
              setIsOpen(true);
            } else {
              void generateSteps();
            }
          }}
          disabled={isGenerating}
          className="rounded-md border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-100 disabled:cursor-wait disabled:opacity-60"
        >
          {suggestedSteps.length > 0
            ? "Show suggestions"
            : seenSuggestions.length > 0
              ? "Regenerate suggestions"
              : "Break down with AI"}
        </button>
      ) : (
        <section
          aria-label="AI task breakdown"
          className="max-w-2xl space-y-3 rounded-xl border border-violet-200 bg-violet-50/50 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-800">
              AI task breakdown
            </h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                }}
                disabled={isGenerating || isSaving}
                className="text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                Hide suggestions
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Review the suggested steps, uncheck any you do not want, then save
            your selection.
          </p>

          <button
            type="button"
            onClick={() => void generateSteps()}
            disabled={isGenerating || isSaving}
            className="rounded-md bg-violet-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-violet-700 disabled:cursor-wait disabled:opacity-60"
          >
            {isGenerating
              ? suggestedSteps.length > 0
                ? "Generating new suggestions..."
                : "Generating suggestions..."
              : errorMessage && suggestedSteps.length === 0
                ? "Try again"
                : seenSuggestions.length > 0
                  ? "Regenerate suggestions"
                  : "Generate suggestions"}
          </button>

          {isGenerating && (
            <p role="status" className="text-sm text-slate-600">
              {suggestedSteps.length > 0
                ? "Generating a new set of suggestions..."
                : "Generating suggestions..."}
            </p>
          )}

          {errorMessage && (
            <p role="alert" className="text-sm text-rose-700">
              {errorMessage}
            </p>
          )}

          {suggestedSteps.length > 0 && (
            <>
              <ul className="space-y-2">
                {suggestedSteps.map((step, index) => (
                  <li key={`${index}-${step}`}>
                    <label className="flex cursor-pointer items-start gap-2 rounded-lg bg-white px-3 py-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={selectedSteps.includes(step)}
                        onChange={(event) => {
                          setSelectedSteps((current) =>
                            event.target.checked
                              ? [...current, step]
                              : current.filter((selected) => selected !== step),
                          );
                        }}
                        className="mt-0.5 accent-violet-600"
                      />
                      <span>{step}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => void saveSteps()}
                  disabled={
                    selectedSteps.length === 0 || isSaving || isGenerating
                  }
                  className="rounded-md bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving
                    ? "Saving..."
                    : `Save selected steps (${selectedSteps.length})`}
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
