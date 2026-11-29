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
import type { ProfileData } from "../../utils/types/profileTypes";

import { fetchProfile, updateProfile } from "./features/ProfileThunk";

const emptyProfileValues: ProfileFormValues = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  jobTitle: "",
  experience: "",
  workMode: "",
  preferredLocation: "",
  skills: "",
  bio: "",
  linkedIn: "",
  github: "",
  portfolio: "",
};

const toFormValues = (profile: ProfileData | null): ProfileFormValues => ({
  fullName: profile?.name ?? "",
  email: profile?.email ?? "",
  phone: profile?.phone ?? "",
  location: profile?.location ?? "",
  jobTitle: profile?.headline ?? "",
  experience: profile?.experience ?? "",
  workMode: profile?.workMode ?? "",
  preferredLocation: profile?.preferredLocation ?? "",
  skills: profile?.skills ?? "",
  bio: profile?.bio ?? "",
  linkedIn: profile?.linkedInUrl ?? "",
  github: profile?.githubUrl ?? "",
  portfolio: profile?.portfolioUrl ?? "",
});

const Profile = () => {
  const dispatch = useAppDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileFormValues>(emptyProfileValues);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profileData = await dispatch(fetchProfile()).unwrap();
        setProfile(toFormValues(profileData));
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    };

    loadProfile();
  }, [dispatch]);

  return (
    <Formik<ProfileFormValues>
      initialValues={profile}
      validationSchema={profileValidationSchema}
      enableReinitialize
      onSubmit={async (values, { setSubmitting }) => {
        try {
          const updatedProfile = await dispatch(
            updateProfile({
              phone: values.phone,
              location: values.location,
              headline: values.jobTitle,
              bio: values.bio,
              experience: values.experience,
              workMode: values.workMode,
              preferredLocation: values.preferredLocation,
              skills: values.skills,
              linkedInUrl: values.linkedIn,
              githubUrl: values.github,
              portfolioUrl: values.portfolio,
            }),
          ).unwrap();

          setProfile(toFormValues(updatedProfile));
          setIsEditing(false);
        } catch (error) {
          console.error("Failed to update profile:", error);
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
