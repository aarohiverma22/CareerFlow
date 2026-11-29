import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import ProfileHeader from "./components/ProfileHeader";
import ProfileOverview from "./components/ProfileOverview";
import PersonalInformation from "./components/PersonalInformation";
import ProfessionalInformation from "./components/ProfessionalInformation";
import SocialLinks from "./components/SocialLinks";
import { useAppDispatch } from "../../store/hooks";
import { profileValidationSchema } from "../../utils/validations/profileValidation";
import type { ProfileFormValues } from "../../utils/types/profileTypes";
import type { ProfileData } from "../../api/profileApi";
import { fetchProfile, updateProfile } from "./features/ProfileThunk";

const initialValues: ProfileFormValues = {
  fullName: "Aarohi Verma",
  email: "aarohiverma2020@gmail.com",
  phone: "",
  location: "India",
  jobTitle: "Software Developer",
  experience: "1.5+ year",
  workMode: "Hybrid",
  preferredLocation: "Gurgaon / Noida",
  skills:
    "React, TypeScript, Tailwind, JavaScript, HTML, CSS, Bootstrap, Node.js, Express, Mongo DB",
  linkedIn: "https://www.linkedin.com/in/aarohi-verma-839a56259/",
  github: "https://github.com/aarohiverma22",
  portfolio: "",
};

const toFormValues = (profile: ProfileData): ProfileFormValues => ({
  ...initialValues,
  fullName: profile.name ?? "",
  email: profile.email ?? "",
  phone: profile.phone ?? "",
  location: profile.location ?? "",
  jobTitle: profile.headline ?? "",
  linkedIn: profile.linkedInUrl ?? "",
  github: profile.githubUrl ?? "",
  portfolio: profile.portfolioUrl ?? "",
});

const Profile = () => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileFormValues>(initialValues);

  useEffect(() => {
    const loadProfile = async () => {
      const profileData = await dispatch(fetchProfile()).unwrap();

      setProfile(toFormValues(profileData));
    };

    loadProfile();
  }, [dispatch]);

  return (
    <Formik<ProfileFormValues>
      initialValues={profile}
      validationSchema={profileValidationSchema}
      enableReinitialize
      onSubmit={async (values, { setSubmitting }) => {
        setSubmitting(true);

        try {
          const updatedProfile = await dispatch(
            updateProfile({
              phone: values.phone,
              location: values.location,
              headline: values.jobTitle,
              linkedInUrl: values.linkedIn,
              githubUrl: values.github,
              portfolioUrl: values.portfolio,
            }),
          ).unwrap();

          setProfile((previous) => ({
            ...previous,
            fullName: updatedProfile.name ?? previous.fullName,
            email: updatedProfile.email ?? previous.email,
            phone: updatedProfile.phone ?? previous.phone,
            location: updatedProfile.location ?? previous.location,
            jobTitle: updatedProfile.headline ?? previous.jobTitle,
            linkedIn: updatedProfile.linkedInUrl ?? previous.linkedIn,
            github: updatedProfile.githubUrl ?? previous.github,
            portfolio: updatedProfile.portfolioUrl ?? previous.portfolio,
          }));
          setIsEditing(false);
        } catch {
          // Errors are surfaced through the profile slice state.
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ resetForm, isSubmitting }) => (
        <Form className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
          <ProfileHeader
            isEditing={isEditing}
            onEdit={() => setIsEditing(true)}
            onCancel={() => {
              resetForm();
              setIsEditing(false);
            }}
            isSubmitting={isSubmitting}
          />

          <ProfileOverview />
          <PersonalInformation isEditing={isEditing} />
          <ProfessionalInformation isEditing={isEditing} />
          <SocialLinks isEditing={isEditing} />
        </Form>
      )}
    </Formik>
  );
};

export default Profile;
