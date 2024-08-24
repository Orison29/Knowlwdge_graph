import axios from "axios";
import Cookies from "js-cookie";

/**
 * Custom Hook for uploading knowledge graph data
 * @returns {Function} Upload function that handles graph data and files
 */
export default function useUploadKnowledgeGraph() {
    return async (user_id, nodes, edges) => {
        const formData = new FormData();
        const project_id = Cookies.get("project_id") || "p1";

        // Append JSON data
        formData.append("nodes", JSON.stringify(nodes));
        formData.append("edges", JSON.stringify(edges));
        
        // Check if any nodes have files
        let has_files = false;
        for (const node of nodes) {
            console.log("Node:", node);
        }
        nodes.forEach((node) => {
            if (node.data?.documentationFile instanceof File) {
                formData.append("files", node.data.documentationFile);
                has_files = true;
            }
        });
        console.log("Has Files:", has_files);
        
        try {
            // Add has_files as a query parameter instead of form data
            const response = await axios.post(
                `https://api.wynlabs.ai/save_project/${user_id}/${project_id}?has_files=${has_files}`, 
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            console.log("Upload successful:", response.data);
            return response.data;
        } catch (error) {
            console.error("Upload failed:", error.response?.data || error.message);
            throw error;
        }
    };
}