import { useState, useEffect } from "react";
import { fetchAuthSession, getCurrentUser } from "@aws-amplify/auth";
import { IoT } from "@aws-sdk/client-iot";

export default function useFetchIoTData() {
  const [userData, setUserData] = useState({ username: "User", userId: "ID1234" });
  const [things, setThings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const currentUser = await getCurrentUser();
        console.log(currentUser.userId);
        setUserData({
          username: currentUser.signInDetails.loginId || "Guest User",
          userId: currentUser.userId || "Unknown",
        });

        const session = await fetchAuthSession();
        const credentials = session.credentials;

        const iot = new IoT({
          region: "us-east-1",
          credentials: {
            accessKeyId: credentials.accessKeyId,
            secretAccessKey: credentials.secretAccessKey,
            sessionToken: credentials.sessionToken,
          },
        });

        const response = await iot.listThings({});
        setThings(response.things || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { userData, things, loading };
}
